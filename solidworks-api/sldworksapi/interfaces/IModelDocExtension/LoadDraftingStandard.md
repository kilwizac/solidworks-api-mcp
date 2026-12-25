---
type: method
interface: IModelDocExtension
member: LoadDraftingStandard
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [core, ui]
---

# IModelDocExtension.LoadDraftingStandard

Loads a custom drafting standard from a file.

## Signature

```csharp
System.Boolean LoadDraftingStandard(System.String FileName)
```

## Parameters

- `FileName` (System.String): Path and filename of the drafting standard to load

## Return Value

True if the specified drafting standard is loaded, false if not

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## Examples

- [Change Drafting Standard to Custom (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Change_Drafting_Standard_to_Custom_Example_VB.htm)

## See Also

- `IModelDocExtension.CopyDraftingStandard`
- `IModelDocExtension.DeleteDraftingStandard`
- `IModelDocExtension.GetDraftingStandardNames`
- `IModelDocExtension.RenameDraftingStandard`
- `IModelDocExtension.SaveDraftingStandard`
