# Lokeshwar Mahto

[Professional portfolio](https://lokisphere.github.io/) · PhD candidate in Chemical Engineering at IIT Kharagpur

I study how powders flow and develop faster discrete element methods for simulating industrial equipment. My research covers multi-level coarse-graining, calibration of pharmaceutical powders and the influence of cohesive fines.

- [Research](https://lokisphere.github.io/#research) covers three studies and their methods.
- [Publications](https://lokisphere.github.io/#publications) includes DOI links and BibTeX for the 2024 and 2025 Powder Technology papers.
- [Experience](https://lokisphere.github.io/#experience) covers my education at IIT Kharagpur, NIT Raipur and DYPIEMR, along with my work with Pfizer, AbbVie and Eli Lilly.
- [Software](https://lokisphere.github.io/#software) links to [LIGGGHTS_MCG](https://github.com/Lokisphere/LIGGGHTS_MCG) and [LIGGGHTS-EEPA](https://github.com/Lokisphere/LIGGGHTS-EEPA).
- [Presentations](https://lokisphere.github.io/#talks) includes Powder & Grains, AIChE and the particulate systems symposium in Chandigarh.

## Applying this update to GitHub Pages

This update was prepared for the root of the master branch of [Lokisphere/Lokisphere.github.io](https://github.com/Lokisphere/Lokisphere.github.io) at commit `d7142d1`. It also works on its own. Open `index.html` to preview the portfolio locally.

1. Extract the archive. Copy its contents to the root of your repository, merging the assets folder. The existing files changed by this update are `README.md` and `_config.yml`. Keep the new `index.html` alongside them.
2. In GitHub's web interface, use **Add file → Upload files** and drag the extracted files and folders into the upload area. Check that the root contains `index.html`, `_config.yml` and `assets/`. If you use a local Git checkout instead, review and commit the files there.
3. Review the content, CV and contact information before merging the change into `master`. A Pages build serving that branch from the repository root publishes the new site. Under **Settings → Pages**, check the publishing source if the site does not update.
4. After deployment, visit the homepage, open a research study and test the CV link. The previous URLs for publications, talks, the portfolio and the CV redirect to the corresponding content.

## Updating the site

- Edit `index.html` for text, research details, links and talks. The three study dialogs use the HTML templates near the bottom of the file.
- If you add a paper with citation copying, add the corresponding data to `references` in `assets/portfolio.js`.
- Replace `assets/Lokeshwar-Mahto-CV.pdf` to update both CV links. The website edition omits phone numbers and referee contact information.
- Edit `assets/portfolio.css` for layout and typography. The locally hosted Inter font is distributed with its OFL license in `assets/Inter-LICENSE.txt`.
- The hopper and study images are original 3D illustrations. The animated particles illustrate discharge and do not encode measured velocities. The animation respects reduced-motion preferences.

The original Academic Pages repository files can stay in place. The updated configuration excludes the example collections and old sample content, so only the portfolio and its supporting files are served. The original project's license is retained in the repository.
