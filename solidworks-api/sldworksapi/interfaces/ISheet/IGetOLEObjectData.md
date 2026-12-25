---
type: method
interface: ISheet
member: IGetOLEObjectData
returns: System.Boolean
docset: sldworksapi
deprecated: true
since_version: unknown
categories: [drawings]
---

# ISheet.IGetOLEObjectData

Obsolete. Superseded by ISwOLEObject.

## Signature

```csharp
System.Boolean IGetOLEObjectData(System.Int32 Index, ref System.Byte Buffer)
```

The help page gives `Buffer` as `out`; the SOLIDWORKS type library defines `ref`.

## Parameters

- `Index` (System.Int32)
- `Buffer` (System.Byte)
