---
type: method
interface: IFeatureManager
member: PostSplitBody2
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [features, geometry]
---

# IFeatureManager.PostSplitBody2

Creates a Split feature.

## Signature

```csharp
System.Object PostSplitBody2(System.Object BodiesToMark, System.Boolean ConsumeCut, System.Object Origins, System.Object SavePaths, System.String OverrideTemplateName)
```

## Parameters

- `BodiesToMark` (System.Object): Array of bodies to mark for the split operation
- `ConsumeCut` (System.Boolean): True to remove the bodies from the part, false to not
- `Origins` (System.Object): Array of origins of the bodies to save
- `SavePaths` (System.Object): Array of paths and filenames of the part documents to which to save BodiesToMark
- `OverrideTemplateName` (System.String): Path and filename of the part or assembly template that overrides the default (see Remarks)

## Return Value

Split feature

## Remarks

To create a Split feature:
1. Select the entities to use to split the part into multiple bodies.
2. Call IFeatureManager::PreSplitBody to get all of the bodies created by splitting the part.
3. Call this method to create the Split feature.

The size of the BodiesToMark, Origins, and SavePaths arrays must be equal and greater than 0. If you pass an empty path and filename for a body, then that body is only marked, is not saved to a separate part document, and remains with the original part.

OverrideTemplateName overrides the default part or assembly template that is specified in Tools > Options > System Options > File Locations. The template is applied to all new part or assembly files created during the split operation.

To find out whether the bodies in a Split feature are consumed, use ISplitBodyFeatureData::Consume.

IFeature::GetTypeName2 and IFeature::GetTypeName return:
- Split for a feature that was created by splitting a part into multiple parts by using either this method or the Split feature in the user interface. You can access a split-body feature's data using ISplitBodyFeatureData.
- SplitBody for a body created by splitting a part and saving the body to a part. You cannot access the data of a split body saved to a part.

## Availability

SOLIDWORKS 2018 FCS, Revision Number 26.0

## Examples

- [Create Split Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Split-body_Feature_Example_VB.htm)
- [Create Split Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Split-body_Feature_Example_VBNET.htm)
- [Create Split Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Split-body_Feature_Example_CSharp.htm)

## See Also

- `ISplitBodyFeatureData.GetSplitBodies`
- `ISplitBodyFeatureData.SetSplitBodies2`
