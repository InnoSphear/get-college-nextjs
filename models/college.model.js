import mongoose from "mongoose";

const collegeSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      unique: true,
    },

    code: {
      type: String,
      required: true,
      unique: true,
      uppercase: true,
      trim: true,
    },

    collegeCategory: {
      type: String,
      required: true,
      enum: [
        "Management",
        "Engineering",
        "Medical",
        "Dental",
        "Pharmacy",
        "Law",
        "Architecture",
        "Arts",
        "Computer Application",
        "Other"
      ],
      index: true,
    },

    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
    },

    phone: {
      type: String,
      required: true,
      trim: true,
    },

    address: {
      type: String,
      required: true,
      trim: true,
    },

    city: {
      type: String,
      required: true,
      trim: true,
      index: true,
    },

    state: {
      type: String,
      required: true,
      trim: true,
      index: true,
    },

    country: {
      type: String,
      default: "India",
    },

    website: String,

    establishedYear: {
      type: Number,
      required: true,
    },

    accreditation: {
      type: String,
      default: "NA",
    },

    logo: String,

    images: [
      {
        url: String,
        caption: String,
      }
    ],

    /**
     * 🎓 COURSE + ACADEMIC FEES ONLY
     * CHANGED: Using strings instead of ObjectId references
     */
    courses: [
      {
        course: {
          type: String, // CHANGED: From ObjectId to String
          required: true,
          trim: true,
        },

        level: {
          type: String,
          enum: ["UG", "PG", "Diploma", "PhD"],
          required: true,
        },

        duration: {
          type: String,
          required: true,
        },

        fees: {
          tuitionFee: {
            type: Number,
            required: true,
          },
          otherFee: {
            type: Number,
            default: 0,
          },
          currency: {
            type: String,
            default: "INR",
          },
        },

        seats: Number,

        examsAccepted: [  // CHANGED: From ObjectId array to String array
          {
            type: String,
            trim: true,
          },
        ],
      },
    ],

    placement: {
      averagePackage: Number,
      highestPackage: Number,
      placementPercentage: Number,
    },

    rating: {
      type: Number,
      min: 0,
      max: 5,
      default: 0,
    },

    status: {
      type: String,
      enum: ["active", "inactive"],
      default: "active",
    },

    description: String,
  },
  { timestamps: true }
);

const College =
  mongoose.models.College || mongoose.model("College", collegeSchema);

export default College;