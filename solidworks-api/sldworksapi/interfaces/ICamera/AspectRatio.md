---
type: property
interface: ICamera
member: AspectRatio
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [features]
readonly: false
---

# ICamera.AspectRatio

Gets the aspect ratio (width/height) of the field of view rectangle for the camera.

NOTE: This property is a get-only property. Set is not implemented.

## Signature

```csharp
System.Double AspectRatio {get; set;}
```

## Return Value

Width/height ratio of the view rectangle for the camera

## Remarks

The rectangle is best-fit into a rendering window to determine the actual composition.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14
