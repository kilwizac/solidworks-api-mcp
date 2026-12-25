---
type: method
interface: ICamera
member: GetViewVector
returns: MathVector
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [features, ui]
---

# ICamera.GetViewVector

Gets the direction in which the camera is looking.

## Signature

```csharp
MathVector GetViewVector()
```

## Return Value

Pointer to IMathVector object

## Remarks

Most of the time, the return value is the vector from the camera position to the target, normalized.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14

## See Also

- `ICamera.GetUpVector`
