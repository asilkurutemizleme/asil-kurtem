<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Store approved campaign rules and asset references in one shared module so the carousel and rule tests use the same offers.
- Initialize browser analytics once after hydration using the connector's public measurement ID; never expose server credentials.
- Keep the garment-care sequence in a dedicated presentational component so business copy stays separate from the main page.
