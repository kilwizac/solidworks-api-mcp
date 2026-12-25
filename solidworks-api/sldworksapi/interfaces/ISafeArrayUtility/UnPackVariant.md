---
type: method
interface: ISafeArrayUtility
member: UnPackVariant
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [documents]
---

# ISafeArrayUtility.UnPackVariant

Unpacks the specified packed Variant SafeArray to native SOLIDWORKS Dispatch-based objects of the same data type.

## Signature

```csharp
System.Int32 UnPackVariant(System.Object VariantArray, System.Int32 Count)
```

## Parameters

- `VariantArray` (System.Object): Variant SafeArray
- `Count` (System.Int32): Number of native SOLIDWORKS Dispatch-based objects of the same data type

## Return Value

Native SOLIDWORKS Dispatch-based objects of the same data type

## Availability

SOLIDWORKS 2015 FCS, Revision Number 23.0

## See Also

- `ISafeArrayUtility.GetInfo`
- `ISafeArrayUtility.PackVariant`
