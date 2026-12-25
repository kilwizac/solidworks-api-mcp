---
type: method
interface: IModelDocExtension
member: Make3DExperienceCompatible
returns: void
docset: sldworksapi
deprecated: false
since_version: 2022 SP1
categories: [core, ui]
---

# IModelDocExtension.Make3DExperienceCompatible

Makes the current model compatible with SOLIDWORKS Design connected to the 3DEXPERIENCE platform.

## Signature

```csharp
void Make3DExperienceCompatible(System.Boolean IncludeComponents, ref System.Boolean Result)
```

The help page gives `Result` as `out`; the SOLIDWORKS type library defines `ref`.

## Parameters

- `IncludeComponents` (System.Boolean): True to make components compatible with 3DExperience, false to not
- `Result` (System.Boolean): True if model successfully made compatible with 3DExperience, false if not

## Availability

SOLIDWORKS 2022 SP01, Revision Number 30.1
