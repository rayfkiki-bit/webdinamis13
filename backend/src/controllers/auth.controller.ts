import { Request, Response } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import db from "../config/database";

const JWT_SECRET =
  process.env.JWT_SECRET || "secret";

const JWT_EXPIRES =
  process.env.JWT_EXPIRES_IN || "2h";


export const register = async (
  req: Request,
  res: Response
) => {
  try {
    const {
      name,
      email,
      password,
      role,
    } = req.body;

    if (
      !name ||
      !email ||
      !password
    ) {
      return res.status(400).json({
        message: "Semua field wajib diisi",
      });
    }

    const [cek]: any = await db.execute(
      "SELECT * FROM users WHERE email=?",
      [email]
    );

    if (cek.length > 0) {
      return res.status(400).json({
        message: "Email sudah digunakan",
      });
    }

    const hash = await bcrypt.hash(
      password,
      10
    );

    await db.execute(
      `
      INSERT INTO users
      (name,email,password,role)
      VALUES (?,?,?,?)
      `,
      [
        name,
        email,
        hash,
        role || "viewer",
      ]
    );

    res.status(201).json({
      message: "Register berhasil",
    });
  } catch (err) {
    res.status(500).json(err);
  }
};


export const login = async (
  req: Request,
  res: Response
) => {
  try {
    const {
      email,
      password,
    } = req.body;

    const [rows]: any = await db.execute(
      "SELECT * FROM users WHERE email=?",
      [email]
    );

    if (rows.length == 0) {
      return res.status(404).json({
        message: "User tidak ditemukan",
      });
    }

    const user = rows[0];

    const cocok =
      await bcrypt.compare(
        password,
        user.password
      );

    if (!cocok) {
      return res.status(401).json({
        message: "Password salah",
      });
    }

    const token = jwt.sign(
      {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
      JWT_SECRET,
      {
        expiresIn: JWT_EXPIRES,
      } as jwt.SignOptions
    );

    res.json({
      message: "Login berhasil",
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (err) {
    res.status(500).json(err);
  }
};


export const profile = async (
  req: any,
  res: Response
) => {
  res.json({
    message: "Data profile",
    user: req.user,
  });
};