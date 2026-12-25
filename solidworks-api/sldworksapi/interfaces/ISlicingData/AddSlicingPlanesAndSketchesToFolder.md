---
type: property
interface: ISlicingData
member: AddSlicingPlanesAndSketchesToFolder
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2020 SP0
categories: [documents, sketches]
readonly: false
---

# ISlicingData.AddSlicingPlanesAndSketchesToFolder

Gets or sets whether to add slicing planes and sketches to a folder in the FeatureManager design tree.

## Signature

```csharp
System.Boolean AddSlicingPlanesAndSketchesToFolder {get; set;}
```

## Return Value

True to add slicing planes and sketches to a folder in the FeatureManager design tree, false to not

## Remarks

If this property is set to true, then after slicing, a Slice1 folder is created in the FeatureManager design tree from which you can explicitly select and edit the slicing sketches and reference planes.

## Availability

SOLIDWORKS 2020 SP0 and later

## Examples

- [ISlicingData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ISlicingData.html)
