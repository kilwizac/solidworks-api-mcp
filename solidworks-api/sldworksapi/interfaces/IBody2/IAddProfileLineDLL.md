---
type: method
interface: IBody2
member: IAddProfileLineDLL
returns: Curve
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [documents, geometry]
---

# IBody2.IAddProfileLineDLL

Adds a profile line.

## Signature

```csharp
Curve IAddProfileLineDLL(ref System.Double RootPoint, ref System.Double Direction)
```

## Parameters

- `RootPoint` (System.Double): Pointer to an array of 3 doubles (x,y,z)
- `Direction` (System.Double): Pointer to an array of 3 doubles (x,y,z)

## Return Value

Pointer to the profile line curve

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0
