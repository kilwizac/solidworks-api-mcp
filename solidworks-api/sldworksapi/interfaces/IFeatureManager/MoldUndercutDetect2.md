---
type: method
interface: IFeatureManager
member: MoldUndercutDetect2
returns: void
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features]
---

# IFeatureManager.MoldUndercutDetect2

Detects trapped, also called undercut, areas in a model that cannot be ejected from the mold.

## Signature

```csharp
void MoldUndercutDetect2(System.Int32 ColUndercut1, System.Int32 ColUndercut2, System.Int32 ColOccluded, System.Int32 ColStraddle, System.Int32 ColBase, System.Boolean BCoordInput, System.Double Dx, System.Double Dy, System.Double Dz)
```

## Parameters

- `ColUndercut1` (System.Int32): Value (COLORREF type) that specifies the color for the faces invisible from one direction that form an undercut
- `ColUndercut2` (System.Int32): Value (COLORREF type) that specifies the color for the faces invisible from a second direction that form an undercut
- `ColOccluded` (System.Int32): Value (COLORREF type) that specifies the color for the faces invisible from both directions that form an undercut
- `ColStraddle` (System.Int32): Value (COLORREF type) that specifies the color for the faces with draft in both directions that form an undercut
- `ColBase` (System.Int32): Value (COLORREF type) that specifies the color for the faces that do not form undercuts; that is, all faces except the undercut faces
- `BCoordInput` (System.Boolean): True to enable coordinate input to control the direction of pull, false to not
- `Dx` (System.Double): x coordinate to control the direction of pull
- `Dy` (System.Double): y coordinate to control the direction of pull
- `Dz` (System.Double): z coordinate to control the direction of pull

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## See Also

- `ICavityFeatureData`
- `ICoreFeatureData`
- `IPartingLineFeatureData`
- `IPartingSurfaceFeatureData`
- `IRuledSurfaceFeatureData`
- `IShutOffSurfaceFeatureData`
- `IToolingSplitFeatureData`
