const Job = require("../models/Job");


// ===============================
// Upload Job
// ===============================

exports.createJob = async (req, res) => {

    try {

        const {
            company,
            title,
            type,
            category,
            hours,
            salary,
            address
        } = req.body;


        const job = new Job({

            company,
            title,
            type,
            category,
            hours,
            salary,
            address

        });


        await job.save();


        res.status(201).json({

            success: true,
            message: "Job uploaded successfully",
            job

        });


    } catch (err) {

        res.status(500).json({

            success: false,
            message: err.message

        });

    }

};



// ===============================
// Get All Jobs
// ===============================

exports.getJobs = async (req, res) => {

    try {

        const jobs = await Job.find()
            .sort({ createdAt: -1 });


        res.json({

            success: true,
            jobs

        });


    } catch (err) {

        res.status(500).json({

            success: false,
            message: err.message

        });

    }

};



// ===============================
// Delete Job
// ===============================

exports.deleteJob = async (req, res) => {

    try {


        const job = await Job.findByIdAndDelete(req.params.id);


        if (!job) {

            return res.status(404).json({

                success: false,
                message: "Job not found"

            });

        }



        res.json({

            success: true,
            message: "Job deleted successfully"

        });



    } catch (err) {


        res.status(500).json({

            success: false,
            message: err.message

        });


    }

};