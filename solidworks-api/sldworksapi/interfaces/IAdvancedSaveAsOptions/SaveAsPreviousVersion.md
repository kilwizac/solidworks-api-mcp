---
type: property
interface: IAdvancedSaveAsOptions
member: SaveAsPreviousVersion
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2024 SP0
categories: [file-io]
readonly: false
---

# IAdvancedSaveAsOptions.SaveAsPreviousVersion

Sets the SOLIDWORKS version to save to.

## Signature

```csharp
System.Int32 SaveAsPreviousVersion {set;}
```

## Return Value

SOLIDWORKS version to save to (see Remarks)

## Remarks

Examine the Remarks of ISldWorks::VersionHistory to find the SOLIDWORKS version to save to.

For this property to save a model as a previous version, you must also use IAdvancedSaveAsOptions::ModifyItemsNameAndPath to change the name/path of all of the model's references. You must provide a different name/path than the current name/path, otherwise the SaveAs operation may fail because overwriting the same file is not supported.

## Availability

SOLIDWORKS 2024 SP0 and later

## Examples

- [IAdvancedSaveAsOptions](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IAdvancedSaveAsOptions.html)
