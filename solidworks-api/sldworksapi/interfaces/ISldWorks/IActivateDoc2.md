---
type: method
interface: ISldWorks
member: IActivateDoc2
returns: ModelDoc
docset: sldworksapi
deprecated: true
since_version: unknown
categories: [core, documents, ui]
---

# ISldWorks.IActivateDoc2

Obsolete. Superseded by ISldWorks::ActivateDoc2 and ISldWorks::IActivateDoc3.

## Signature

```csharp
ModelDoc IActivateDoc2(System.String Name, System.Boolean Silent, ref System.Int32 Errors)
```

The help page gives `Errors` as `out`; the SOLIDWORKS type library defines `ref`.

## Parameters

- `Name` (System.String)
- `Silent` (System.Boolean)
- `Errors` (System.Int32)
