---
type: interface
interface: ISlicingData
docset: sldworksapi
deprecated: false
since_version: 2020 SP0
categories: [documents]
---

# ISlicingData

Allows access to slicing tool data.

## Remarks

You must pre-select the first slicing plane before you can access the default bounding box directions for slicing.

IFeatureManager::InsertSlicing takes this data object and invokes the Slicing tool. The Slicing tool creates a parallel or radial series of slicing planes with sketches that intersect, or slice, the model.

For more information, see the Slicing Tool topics in the SOLIDWORKS Design user-interface help.

## Availability

Listed as new in SOLIDWORKS 2020 SP0 by the release notes.

## Examples

- [Slice a Model (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Slice_a_Model_Example_CSharp.htm)
- [Example on the help page of ISlicingData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ISlicingData.html)

## Accessors

- `IFeatureManager.GetSlicingData`
