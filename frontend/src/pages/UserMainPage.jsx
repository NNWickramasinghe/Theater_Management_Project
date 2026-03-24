import UserAbout from "./UserAbout";
import UserFooter from "./UserFooter";
import UserHome from "./UserHome";
import UserServices from "./UserSevices";
import UserGallery from "./UserGallery";
import UserMovieList from "./UserMovieList";
import UserBookings from "./UserBookings";

function UserMainPage() {
  return (
    <div>
      <section id="userhome" className="scroll-mt-16">
        <UserHome />
      </section>

      <section id="userabout" className="scroll-mt-16">
        <UserAbout />
      </section>

      <section id="userservices" className="scroll-mt-16">
        <UserServices />
      </section>

      <section id="usergallery" className="scroll-mt-16">
        <UserGallery />
      </section>

      <section id="movie" className="scroll-mt-16">
        <UserMovieList />
      </section>

      <section id="booking" className="scroll-mt-16">
        <UserBookings />
      </section>

      <section id="userfooter">
        <UserFooter />
      </section>
    </div>
  );
}

export default UserMainPage;
