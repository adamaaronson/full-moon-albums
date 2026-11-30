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
        <div className="app best-albums-of-year">
            <div className="pattern"></div>
            <header className="best-albums-header">
                <div className="best-albums-header-contents">
                    <h1 className="best-albums-title">
                        Best Albums of&nbsp;2026
                    </h1>
                    <h2 className="best-albums-byline">
                        by <a href="https://aaronson.org">Adam Aaronson</a>
                    </h2>
                    <p className="best-albums-description">
                        I listened to over 200 albums that came out this year,
                        and these are my&nbsp;favorites.
                    </p>
                    <p className="best-albums-description">
                        For&nbsp;my&nbsp;favorite albums of all time, check out{' '}
                        <a href="/full-moon-albums/">Full Moon Albums</a>! And
                        if you're curious, here's{' '}
                        <a href="/full-moon-albums/#/best-albums-of-2025">
                            my list from last year
                        </a>{' '}
                        and{' '}
                        <a href="/full-moon-albums/#/best-albums-of-2024">
                            the year before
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
