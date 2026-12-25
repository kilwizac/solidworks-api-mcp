---
type: interface
interface: IPartialEdgeFilletData
docset: sldworksapi
deprecated: false
since_version: 2020 SP0
categories: [features, geometry]
---

# IPartialEdgeFilletData

Allows access to partial fillet/chamfer properties.

## Remarks

Use IFeature.GetErrorCode2 after creating the partial edge fillet feature to see if anything is wrong with the new feature.

For more information, see the Partial Edge Parameters section of the Constant Size Fillets topic in the SOLIDWORKS Design user-interface help.

## Availability

Listed as new in SOLIDWORKS 2020 SP0 by the release notes.

## Examples

- [Create Partial Chamfer (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Partial_Chamfer_Example_CSharp.htm)
- [Example on the help page of IPartialEdgeFilletData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IPartialEdgeFilletData.html)

## Accessors

- `ISimpleFilletFeatureData2.GetPartialEdgeFilletData`
