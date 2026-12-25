---
type: method
interface: IAdvancedSaveAsOptions
member: SetPrefixSuffixToAll
returns: void
docset: sldworksapi
deprecated: false
since_version: 2020 SP2
categories: [file-io]
---

# IAdvancedSaveAsOptions.SetPrefixSuffixToAll

Sets a prefix and/or a suffix on all component reference names.

## Signature

```csharp
void SetPrefixSuffixToAll(System.String PrefixString, System.String SuffixString)
```

## Parameters

- `PrefixString` (System.String): Prefix
- `SuffixString` (System.String): Suffix

## Remarks

This method applies a prefix/suffix to the names of all references except the top-level document. After calling this method, call IAdvancedSaveAsOptions::ModifyItemsNameAndPath to modify the name and path of individual references and/or the top-level assembly.

## Availability

SOLIDWORKS 2020 SP2 and later

## Examples

- [IAdvancedSaveAsOptions](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IAdvancedSaveAsOptions.html)
