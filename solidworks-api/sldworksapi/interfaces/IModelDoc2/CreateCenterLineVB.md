---
type: method
interface: IModelDoc2
member: CreateCenterLineVB
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# IModelDoc2.CreateCenterLineVB

Creates a center line from P1 to P2 and can be used in Visual Basic for Applications (VBA) and other forms of Basic that do not support SafeArrays.

## Signature

```csharp
void CreateCenterLineVB(System.Double X1, System.Double Y1, System.Double Z1, System.Double X2, System.Double Y2, System.Double Z2)
```

## Parameters

- `X1` (System.Double): Location of first end point in meters
- `Y1` (System.Double): Location of first end point in meters
- `Z1` (System.Double): Location of first end point in meters
- `X2` (System.Double): Location of second end point in meters
- `Y2` (System.Double): Location of second end point in meters
- `Z2` (System.Double): Location of second end point in meters

## Remarks

You can also create centerline construction geometry using IModelDoc2::CreateLine2 and ISketchSegment::ConstructionGeometry.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IModelDoc2.CreateCenterLine`
- `IModelDoc2.ICreateCenterLine`
