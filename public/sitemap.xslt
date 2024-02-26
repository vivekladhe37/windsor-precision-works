<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet xmlns:xsl="http://www.w3.org/1999/XSL/Transform" xmlns:s="http://www.sitemaps.org/schemas/sitemap/0.9" version="1.0">
   <xsl:template match="/">
      <html>
         <head>
            <title>Sitemap</title>
            <style>
               /* CSS styles */
               body {
                  font-family: Arial, sans-serif;
                  line-height: 1.6;
                  margin: 20px;
                  background-color: #333; /* Dark background color */
                  color: #fff; /* Text color */
               }
               h1 {
                  text-align: center;
               }
               .sitemap-container {
                  display: flex; /* Display children side by side */
                  justify-content: space-between; /* Space between children */
               }
               .sitemap-list, .image-container {
                  display:flex;
                  flex: 1; /* Occupy remaining space */
                  justify-content: center; /* Center content horizontally */
                  align-items: center; /* Center content vertically */
               }
               ul {
                  list-style-type: none;
                  padding: 0;
               }
               li {
                  margin-bottom: 15px;
               }
               .url {
                  font-weight: bold;
               }
               .url a {
                  color: #007bff;
                  text-decoration: none;
               }
               .url a:hover {
                  text-decoration: underline;
               }
               .last-modified {
                  color: #666;
               }
               .change-freq {
                  color: #28a745;
               }
               .priority {
                  color: #dc3545;
               }
               .image-container img {
                  max-width: 100%; /* Set maximum width to 100% */
                  max-height: 100%; /* Set maximum height to 100% */
                  width: auto; /* Allow the image to scale proportionally */
                  height: auto; /* Allow the image to scale proportionally */
               }

               /* Media queries for responsiveness */
               @media screen and (max-width: 768px) {
                  .sitemap-container {
                     flex-direction: column;
                  }
               }
            </style>
         </head>
         <body>
            <h1>Sitemap</h1>
            <div class="sitemap-container">
               <div class="sitemap-list">
                  <ul>
                     <xsl:for-each select="s:urlset/s:url">
                        <li>
                           <span class="url">
                              <a href="{s:loc}">
                                 <xsl:value-of select="s:loc" />
                              </a>
                           </span>
                           <br />
                           <span class="last-modified">
                              Last Modified:
                              <xsl:value-of select="s:lastmod" />
                           </span>
                           <br />
                           <span class="change-freq">
                              Change Frequency:
                              <xsl:value-of select="s:changefreq" />
                           </span>
                           <br />
                           <span class="priority">
                              Priority:
                              <xsl:value-of select="s:priority" />
                           </span>
                        </li>
                     </xsl:for-each>
                  </ul>
               </div>
               <div class="image-container">
                  <img src="sitemap.png" alt="Site Map Currently Not Available" />
               </div>
            </div>
         </body>
      </html>
   </xsl:template>
</xsl:stylesheet>
