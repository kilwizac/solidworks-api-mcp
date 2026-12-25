---
type: method
interface: IBody2
member: FindAttribute
returns: Attribute
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [documents, geometry]
---

# IBody2.FindAttribute

Finds an attribute on a body.

## Signature

```csharp
Attribute FindAttribute(AttributeDef AttributeDef, System.Int32 WhichOne)
```

## Parameters

- `AttributeDef` (AttributeDef): Pointer to the attribute definition that you want to find
- `WhichOne` (System.Int32): Instance number of this type on the body (0, 1, 2, 3, and so on)

## Return Value

Pointer to the attribute instance

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0
