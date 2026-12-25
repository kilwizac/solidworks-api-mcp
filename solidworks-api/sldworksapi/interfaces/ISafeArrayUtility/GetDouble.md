---
type: method
interface: ISafeArrayUtility
member: GetDouble
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [documents]
---

# ISafeArrayUtility.GetDouble

Gets the specified double value in a Variant SafeArray of double values.

## Signature

```csharp
System.Double GetDouble(System.Object VariantArray, System.Int32 Index)
```

## Parameters

- `VariantArray` (System.Object): Variant SafeArray of double values
- `Index` (System.Int32): Index of double value

## Return Value

Double value

## Availability

SOLIDWORKS 2015 FCS, Revision Number 23.0

## Examples

- [Get Spline Points (C++)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Spline_Points_Example_CPlusPlus_COM.htm)

## See Also

- `ISafeArrayUtility.PutDouble`
