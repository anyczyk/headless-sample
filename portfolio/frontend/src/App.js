import React from 'react';
import { useQuery, gql } from '@apollo/client';
import SimpleTextWithImage from './components/SimpleTextWithImage';
import SimpleGallery from './components/SimpleGallery';
import SliderSwiper from './components/SliderSwiper';

const GET_PAGE_CONTENT = gql`
  query GetPageContent {
    pages {
      nodes {
        title
        editorBlocks {
          __typename
          ... on CoreParagraphBlock {
            attributes {
              content
            }
          }
        }
      }
    }
  }
`;

function App() {
  const { loading, error, data } = useQuery(GET_PAGE_CONTENT);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error :(</p>;

  return (
    <div className="App">
      {data.pages.nodes.map((page, index) => (
        <div key={index}>
          <h1>{page.title}</h1>
          {/* Tutaj będzie logika renderowania bloków */}
        </div>
      ))}
    </div>
  );
}

export default App;
