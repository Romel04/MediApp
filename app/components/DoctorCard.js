import Image from "next/image";
import Link from "next/link";

const DoctorCard = ({ doctor }) => {
  return (
    /* Added 'flex flex-col justify-between h-full' to ensure cards take up equal height */
    <div className="bg-white rounded-lg shadow-lg overflow-hidden transition-transform transform hover:scale-105 duration-300 ease-in-out p-4 sm:p-6 flex flex-col justify-between h-full">
      <div>
        {/* Header section with Doctor Name and Image */}
        <div className="flex flex-col sm:flex-row items-center p-4 bg-gradient-to-r from-blue-400 to-blue-500 text-white rounded-lg">
          {/* Added 'flex-shrink-0' so the wrapper never squishes into an oval */}
          <div className="w-20 h-20 rounded-full bg-white flex items-center justify-center mr-0 sm:mr-4 mb-4 sm:mb-0 overflow-hidden shadow-md flex-shrink-0">
            <Image
              src={doctor.profilePicture || "/assets/docProfile.png"}
              alt="Doctor"
              width={500}
              height={500}
              className="object-cover w-full h-full"
            />
          </div>
          <div className="text-center sm:text-left min-w-0">
            <h2 className="text-xl sm:text-2xl font-bold truncate-2-lines">{doctor.dr_title} {doctor.fullName}</h2>
            <p className="text-sm italic opacity-90">{doctor.specialities.join(", ")}</p>
          </div>
        </div>

        {/* Body section with more details */}
        <div className="mt-4">
          <p className="text-gray-700 mb-2">
            <span className="font-semibold">Age: </span>
            {doctor.age} years
          </p>
          {/* Added a line clamp so extremely long bios don't completely deform individual cards */}
          <p className="text-gray-700 mb-2 line-clamp-3">
            <span className="font-semibold">Bio: </span>
            {doctor.bio}
          </p>

          <h3 className="font-semibold mt-4">Chamber Details:</h3>
          {doctor.chamberDetails && doctor.chamberDetails.length > 0 ? (
            <div className="text-gray-700 mb-2 text-sm">
              <p>
                <span className="font-semibold">{doctor.chamberDetails[0].chamberName}</span>
                <span> - {doctor.chamberDetails[0].address}, {doctor.chamberDetails[0].city}</span>
                <span className="block mt-1 text-blue-600 font-medium">(Fee: ${doctor.chamberDetails[0].chamberFee})</span>
              </p>
            </div>
          ) : (
            <p className="text-gray-500 italic text-sm">No chamber details available.</p>
          )}
        </div>
      </div>

      {/* Button section anchored cleanly to the bottom */}
      <div className="text-center mt-6">
        <Link href={`/doctors/${doctor._id}`} passHref>
          <button className="w-full px-4 py-2 bg-secondary text-white font-semibold rounded-md hover:bg-secondary-dark shadow-md transition duration-300 transform hover:scale-105">
            View Profile
          </button>
        </Link>
      </div>
    </div>
  );
};

export default DoctorCard;