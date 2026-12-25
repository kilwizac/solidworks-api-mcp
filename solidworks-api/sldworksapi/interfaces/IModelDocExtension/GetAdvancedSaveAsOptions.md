---
type: method
interface: IModelDocExtension
member: GetAdvancedSaveAsOptions
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2020 SP2
categories: [core, file-io, ui]
---

# IModelDocExtension.GetAdvancedSaveAsOptions

Gets the advanced File > Save As options.

## Signature

```csharp
System.Object GetAdvancedSaveAsOptions(System.Int32 Options)
```

## Parameters

- `Options` (System.Int32): Save with references options as defined in swSaveWithReferencesOptions (see Remarks)

## Return Value

IAdvancedSaveAsOptions

## Remarks

Call this method before calling IModelDocExtension::SaveAs3.

IAdvancedSaveAsOptions::GetItemsNameAndPath returns a list of items according to how the Options parameter is specified in this method.

## Availability

SOLIDWORKS 2020 SP2 and later

## Examples

- [IAdvancedSaveAsOptions](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IAdvancedSaveAsOptions.html)
