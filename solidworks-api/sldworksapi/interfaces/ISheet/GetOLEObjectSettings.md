---
type: method
interface: ISheet
member: GetOLEObjectSettings
returns: System.Object
docset: sldworksapi
deprecated: true
since_version: unknown
categories: [drawings]
---

# ISheet.GetOLEObjectSettings

Obsolete. Superseded by ISwOLEObjectAspect, ISwOLEObject::Boundaries, ISWOLEObject::IGetBoundaries, ISwOLEObject::ISetBoundaries, ISwOLEObject::IGetBuffer, and ISwOLEObject::Buffer.

## Signature

```csharp
System.Object GetOLEObjectSettings(System.Int32 Index, ref System.Int32 ByteCount, ref System.Int32 Aspect)
```

The help page gives `Aspect` and `ByteCount` as `out`; the SOLIDWORKS type library defines `ref`.

## Parameters

- `Index` (System.Int32)
- `ByteCount` (System.Int32)
- `Aspect` (System.Int32)
