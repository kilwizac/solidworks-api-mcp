---
type: method
interface: IModelDocExtension
member: CopyDraftingStandard
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [core, ui]
---

# IModelDocExtension.CopyDraftingStandard

Copy the current custom drafting standard.

## Signature

```csharp
System.Boolean CopyDraftingStandard(System.String Name)
```

## Parameters

- `Name` (System.String): Name of current custom drafting standard

## Return Value

True if the custom drafting standard is copied, false if not

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## See Also

- `IModelDocExtension.DeleteDraftingStandard`
- `IModelDocExtension.LoadDraftingStandard`
- `IModelDocExtension.RenameDraftingStandard`
- `IModelDocExtension.SaveDraftingStandard`
- `IModelDocExtension.GetDraftingStandardNames`
