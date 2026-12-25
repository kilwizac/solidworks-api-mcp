---
type: method
interface: IModelDocExtension
member: SaveDraftingStandard
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [core, file-io, ui]
---

# IModelDocExtension.SaveDraftingStandard

Saves the current custom drafting standard to a file.

## Signature

```csharp
System.Boolean SaveDraftingStandard(System.String FileName)
```

## Parameters

- `FileName` (System.String): Path and filename for the current custom drafting standard to save to a file

## Return Value

True if the current custom drafting standard is saved to a file, false if not

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## See Also

- `IModelDocExtension.CopyDraftingStandard`
- `IModelDocExtension.DeleteDraftingStandard`
- `IModelDocExtension.GetDraftingStandardNames`
- `IModelDocExtension.LoadDraftingStandard`
- `IModelDocExtension.RenameDraftingStandard`
