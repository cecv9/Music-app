
import { ListMusic } from "./components/ListMusic";
import { NavBar } from "./components/NavBar";
import { Player } from "./components/Player";

export const HomeMusic = () => {
  return (
    <>
      <main className="d-block" style={{width:'100vw', height:'100dvh'}}>
        <article className="row">
          <section className="col-md-12 col-lg-10 col-sm-12">
            <NavBar />
            <ListMusic />
          </section>
        </article>

        <article className="position-fixed bottom-0">
          <Player />
        </article>
      </main>
    </>
  );
};
