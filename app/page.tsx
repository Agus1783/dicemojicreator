import AvatarGenerator from "./component/main/AvatarGenerator";

export default function Home() {

  return (
    <main className="homeMain">
      <section className="heroCard">
        <h1 className="hTitle">Avatar Generator</h1>
        <p className="hSubtitle">Generate avatar matching with your input</p>
        <div style={{ width: '100%', marginTop: 12 }}>
          <AvatarGenerator />
        </div>
      </section>
    </main>
  );
}
