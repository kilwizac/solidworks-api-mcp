---
type: method
interface: IModelDocExtension
member: RenameDraftingStandard
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [core, ui]
---

# IModelDocExtension.RenameDraftingStandard

Rename the current custom drafting to the specifed name.

## Signature

```csharp
System.Boolean RenameDraftingStandard(System.String Name)
```

## Parameters

- `Name` (System.String): New name for current custom drafting standard

## Return Value

True if the current custom drafting standard is renamed, false if not

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## See Also

- `IModelDocExtension.CopyDraftingStandard`
- `IModelDocExtension.DeleteDraftingStandard`
- `IModelDocExtension.GetDraftingStandardNames`
- `IModelDocExtension.LoadDraftingStandard`
- `IModelDocExtension.SaveDraftingStandard`
