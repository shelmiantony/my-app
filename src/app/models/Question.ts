import mongoose, { Schema } from "mongoose";
const QuestionSchema = new Schema(
  {
    title: { type: String, required: true },
    answer: {
      type: String,
      required: true,
    },

    topic: {
      type: String,
      required: true,
    },
    difficulty: {
      type: String,
      enum: ["Easy", "Medium", "Hard"],
      required: true,
    },
  },
  { timestamps: true },
);
export default mongoose.models.Question ||
  mongoose.model("Question", QuestionSchema);
