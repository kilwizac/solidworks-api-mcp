---
type: method
interface: IBody2
member: AddConstantFillets
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [documents, geometry]
---

# IBody2.AddConstantFillets

Creates constant radius fillets on the specified edges on this body.

## Signature

```csharp
System.Object AddConstantFillets(System.Double Radius, System.Object EdgesToFillet)
```

## Parameters

- `Radius` (System.Double): Fillet radius
- `EdgesToFillet` (System.Object): Array of edges to fillet

## Return Value

Array of newly created faces

## Remarks

This method does not work for sheet bodies.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14
