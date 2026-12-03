import { useEffect } from 'react';
import bestAlbumsOf2026 from '../../data/best-of/best-albums-of-2026.json';
import { AlbumGrid } from '../AlbumGrid';
import '../../css/BestOf.scss';
import { Album } from '../Album';
import { Footer } from '../Footer';

export default function BestAlbumsOf2026() {
    useEffect(() => {
        document.title = 'Best Albums of 2026';
    }, []);

    return (
        <div className="app best-albums-of-year best-of-v3">
            <div className="pattern"></div>
            <header className="best-albums-header">
                <div className="best-albums-header-contents">
                    <h1 className="best-albums-title">
                        Best Albums <span className="of">of</span>
                        {'\u00A0'}2026&nbsp;🕺🏻
                    </h1>
                    <h2 className="best-albums-byline">
                        <span className="by">by</span>{' '}
                        <a href="https://aaronson.org">Adam Aaronson</a>
                    </h2>
                    <p className="best-albums-description">
                        I listened to over 200 albums that came out this year,
                        and this is a ranked list of my&nbsp;25&nbsp;favorites.
                    </p>
                    <p className="best-albums-description">
                        When I wasn't listening to newly released albums this
                        year, I was also listening to all 100 of{' '}
                        <i>Rolling Stone Brasil</i>
                        {'\u2009'}'s{' '}
                        <a
                            href="https://en.wikipedia.org/wiki/List_of_Rolling_Stone_Brasil_100_Greatest_Brazilian_Music_Records"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            100 Greatest Brazilian Albums
                        </a>{' '}
                        and deciding that the Steely Dan reunion album{' '}
                        <i>
                            <a
                                href="https://open.spotify.com/album/1IZfi926sBgCgvIwIS2rcS?si=0EAfHMDsTgSLqU6Rl2wd-A"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                Everything Must Go
                            </a>
                        </i>{' '}
                        is actually good.
                    </p>
                    <p className="best-albums-description">
                        For&nbsp;my&nbsp;favorite albums of all time, check out{' '}
                        <a
                            href="/full-moon-albums/"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            Full Moon Albums
                        </a>
                        . And if you're curious, here are my lists from{' '}
                        <a
                            href="/full-moon-albums/#/best-albums-of-2025"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            2025
                        </a>{' '}
                        and{' '}
                        <a
                            href="/full-moon-albums/#/best-albums-of-2024"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            2024
                        </a>
                        .
                    </p>
                </div>
            </header>
            <main className="best-albums-body">
                <AlbumGrid
                    ranked
                    hideYear
                    albums={bestAlbumsOf2026
                        .map((album: Album, index: number) => ({
                            rank: (index + 1).toString(),
                            ...album,
                        }))
                        .toReversed()}
                    onClickFilter={() => {}}
                />
            </main>
            <Footer />
        </div>
    );
}
