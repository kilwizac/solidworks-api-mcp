---
type: enum
name: swFeatureFilletOptions_e
description: Fillet/chamfer options. Bitmask.
member_count: 15
docset: swconst
categories:
  - constants
used_by: []
---

# swFeatureFilletOptions_e

Fillet/chamfer options. Bitmask.

## Values

| Member | Value | Description |
|---|---|---|
| `swFeatureFilletAsymmetric` | 16384 | requires that you specify Direction 1 and Direction 2 radii for the asymmetric sides of the fillet/chamfer |
| `swFeatureFilletAttachEdges` | 64 | set to fillet attached edges between intersecting features; you must pre-select the features |
| `swFeatureFilletConstantWidth` | 512 | set to create a face fillet of constant width |
| `swFeatureFilletCornerType` | 32 |  |
| `swFeatureFilletCurvatureContinuous` | 256 | set to create a smoother curvature between adjacent surfaces; overrides any other cross-sectional profile setting |
| `swFeatureFilletKeepFeatures` | 128 | set to keep cut or boss features visible if you apply a fillet radius large enough to cover them |
| `swFeatureFilletNoTrimNoAttached` | 1024 | set to trim the filleted faces and knit the surfaces into one surface body |
| `swFeatureFilletPropagate` | 1 | set to extend the fillet to all faces that are tangent to the selected face |
| `swFeatureFilletPropagateFeatToParts` | 8192 |  |
| `swFeatureFilletReverseFace1Dir` | 2048 |  |
| `swFeatureFilletReverseFace2Dir` | 4096 |  |
| `swFeatureFilletUniformRadius` | 2 | set for a uniform radius; do not set for multiple radii |
| `swFeatureFilletUseHelpPoint` | 8 | valid only for face fillets/chamfers, set to disambiguate placement of the face fillet/chamfer; requires that you specify a vertex close to where the face blend should occur |
| `swFeatureFilletUseTangentHoldLine` | 16 | set to create a face hold line fillet whose shape is to be determined by a specified part edge or a face projected split line; the radius of the fillet is driven by the distance between the hold line and edge fo fillet |
| `swFeatureFilletVarRadiusType` | 4 | set to create a straight transition fillet that changes from one radius to another linearly while matching edge tangency to an adjacent fillet; do not set to create a smooth transition fillet that changes smoothly from one radius to another when matching edge tangency to an adjacent fillet |