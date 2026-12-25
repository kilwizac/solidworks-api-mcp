---
type: method
interface: IAdvancedSaveAsOptions
member: ModifyItemsNameAndPath
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2020 SP2
categories: [file-io]
---

# IAdvancedSaveAsOptions.ModifyItemsNameAndPath

Modifies the specified reference components with the specified names and paths.

## Signature

```csharp
System.Int32 ModifyItemsNameAndPath(System.Object IdsList, System.Object NamesList, System.Object PathsList)
```

## Parameters

- `IdsList` (System.Object): Array of reference component IDs (see Remarks)
- `NamesList` (System.Object): Array of new reference component names
- `PathsList` (System.Object): Array of new reference component paths

## Return Value

Return code as defined in swSaveItemsPathError_e

## Remarks

Before calling this method call:
1. IAdvancedSaveAsOptions::SetPrefixSuffixToAll
2. IAdvancedSaveAsOptions::GetItemsNameAndPath to populate IDsList.

IdsList, NamesList, and PathsList are the same array size and map one to one. Use Nothing or null to specify no change to an individual reference in each array.

If you use this method to change the name or path of the top-level document, then it overrides the name or path passed in the Name parameter of IModelDocExtension::SaveAs3.

## Availability

SOLIDWORKS 2020 SP2 and later

## Examples

- [IAdvancedSaveAsOptions](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IAdvancedSaveAsOptions.html)

## See Also

- `IAdvancedSaveAsOptions.SaveAsPreviousVersion`
