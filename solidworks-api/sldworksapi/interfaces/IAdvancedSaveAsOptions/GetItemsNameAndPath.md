---
type: method
interface: IAdvancedSaveAsOptions
member: GetItemsNameAndPath
returns: void
docset: sldworksapi
deprecated: false
since_version: 2020 SP2
categories: [file-io]
---

# IAdvancedSaveAsOptions.GetItemsNameAndPath

Gets all reference components' names and paths.

## Signature

```csharp
void GetItemsNameAndPath(out System.Object IdsList, out System.Object NamesList, out System.Object PathsList)
```

## Parameters

- `IdsList` (System.Object): Array of component reference IDs
- `NamesList` (System.Object): Array of component reference names
- `PathsList` (System.Object): Array of component reference paths

## Remarks

IdsList, NamesList, and PathsList are the same array size and map one to one. Call this method to obtain the current list of component references before calling IAdvancedSaveAsOptions::ModifyItemsNameAndPath to modify them.

This method lists component references according to the Options parameter that was specified in the call to IModelDocExtension::GetAdvancedSaveAsOptions.

## Availability

SOLIDWORKS 2020 SP2 and later

## Examples

- [IAdvancedSaveAsOptions](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IAdvancedSaveAsOptions.html)
