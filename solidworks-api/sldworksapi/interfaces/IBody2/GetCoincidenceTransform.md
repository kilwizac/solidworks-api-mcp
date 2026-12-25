---
type: method
interface: IBody2
member: GetCoincidenceTransform
returns: System.Boolean
docset: sldworksapi
deprecated: true
since_version: 2007 SP0
categories: [documents, geometry]
---

# IBody2.GetCoincidenceTransform

Obsolete. Superseded by IBody2::GetCoincidenceTransform2.

## Signature

```csharp
System.Boolean GetCoincidenceTransform(System.Object BodyDispIn, out MathTransform Xform)
```

## Parameters

- `BodyDispIn` (System.Object): Input body
- `Xform` (MathTransform): Pointer to the transformation matrix

## Return Value

True if the bodies (the body on which the method is invoked and the input body) can coincide by applying appropriate transforms, false if not

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15
