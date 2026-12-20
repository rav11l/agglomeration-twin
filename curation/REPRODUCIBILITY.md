# Reproducibility / Воспроизведение

Use Git commit [0f52726e67f4](https://github.com/rav11l/agglomeration-twin/tree/0f52726e67f434d8eeb3c752639335ae80c37300) as the input snapshot. The curation supplement adds a read-only validator; to run it use the current source including this supplement. Existing historical version links and checksums remain unchanged. Python 3.10+; the curation check uses only standard library.

```sh
python scripts/validate_curation.py --root . --report curation/validation-results.json
```

The command checks structural and accounting properties, not independent evidence from the original data providers. Do not replace missing values with zeros. No new data are downloaded. Preserve existing CSV delimiters: comma for core inputs; semicolon + decimal comma for the municipal 2030 series.

Prior model procedures:
```sh
python -m pip install -r requirements.txt
sh run_all.sh
python scripts/build_republic.py
python scripts/test_republic.py
node scripts/test_republic_ui.cjs
node --test tests/laishevo.test.mjs
node tests/site_syntax.cjs
python scripts/build_connectivity_forecast.py --json forecast.json --javascript site/connectivity-forecast.js
python scripts/build_connectivity_horizons.py --json outputs/connectivity-horizons.json --javascript site/connectivity-horizons.js
```
These are documented procedures, not a claim that all ran again. Run in a separate working copy: builders may overwrite outputs. See [municipal macro instructions](../MUNICIPAL_MACRO_2030.md) for the pinned DEL Macro models and external SberIndex ZIP; a full repeat needs those original external files. For international comparison unpack the dedicated archive and run `python recalculate.py`. See [comparison README](../pilots/international-commuting/README.md).

## Release packaging

For version 0.4.5, the candidate source manifest includes the previously tracked release files plus every changed or added file in the 11 commits since the v0.4.4 tag, and the curation files. [Release delta](release-delta.json) preserves commit identities and path-level evidence. The listed `archive_only` outputs of the prior manually assembled Zenodo release must be retained from that archive or regenerated when packaging an equivalent full distribution. A GitHub source archive alone does not automatically contain these generated files. Do not assert equivalence without checking the final package. The final DOI should be assigned by Zenodo, not fabricated. Preserve historical version DOI 10.5281/zenodo.25116376 and GitHub-integrated record 10.5281/zenodo.25116910; use concept 10.5281/zenodo.23725482 as latest-version navigation.

For package checks, compare contents against `release_manifest.json`; verify every new historical-map image and credit file is present, plus all curation files. Generate archive SHA-256 and verify before deposit; only then mark the archive published, with its actual DOI and date.

Full packaging helper: `python scripts/package_full_release.py --previous path/to/agglomeration-twin-v0.4.4.zip --out path/to/agglomeration-twin-v0.4.5.zip`. It imports archive-only entries only when they are absent in the current source, writes SHA-256 and a per-file receipt, and fails on any missing or ambiguous path. Verify the old release against its published checksum. The old extras and their dates remain identifiable.
