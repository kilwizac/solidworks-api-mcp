---
type: method
interface: IModelDoc2
member: Rebuild
returns: void
docset: sldworksapi
deprecated: true
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# IModelDoc2.Rebuild

Obsolete. Superseded by IModelDocExtension::Rebuild.

## Signature

```csharp
void Rebuild(System.Int32 Options)
```

## Parameters

- `Options` (System.Int32): Type of rebuild as defined in swRebuildOptions_e

## Remarks

Use IModelDoc2::GetType to check the type of document.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IModelDoc2.EditRebuild3`
- `IModelDoc2.ForceRebuild3`
- `IModelDocExtension.NeedsRebuild2`
