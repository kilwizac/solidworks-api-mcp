---
type: method
interface: ISwColorContour
member: Value
returns: System.Int32
docset: swpublished
deprecated: true
since_version: 2004 SP0
categories: [documents]
---

# ISwColorContour.Value

Obsolete. Superseded by ISwColorContour1::Value.

## Signature

```csharp
System.Int32 Value(System.Object face, ref System.Single vertexCoords, ref System.Single normalCoords, out System.Double Value)
```

## Parameters

- `face` (System.Object): Face on the model
- `vertexCoords` (System.Single): Array of vertex coordinates (x, y, z) to which to color
- `normalCoords` (System.Single): Array of normal coordinates (x, y, z) to which to color
- `Value` (System.Double): Value defined by the add-in to display

## Return Value

COLORREF value that represents value

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0
