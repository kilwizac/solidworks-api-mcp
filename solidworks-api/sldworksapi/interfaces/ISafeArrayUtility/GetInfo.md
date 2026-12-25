---
type: method
interface: ISafeArrayUtility
member: GetInfo
returns: void
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [documents]
---

# ISafeArrayUtility.GetInfo

Gets the number of elements in a Variant SafeArray and their data type.

## Signature

```csharp
void GetInfo(System.Object VariantArray, out System.Int32 Count, out System.Int32 Type)
```

## Parameters

- `VariantArray` (System.Object): Variant SafeArray
- `Count` (System.Int32): Number of elements in VariantArray
- `Type` (System.Int32): Data type of elements in VariantArray as defined in swSafeArrayType_e

## Availability

SOLIDWORKS 2015 FCS, Revision Number 23.0

## See Also

- `ISafeArrayUtility.PackVariant`
- `ISafeArrayUtility.UnPackVariant`
