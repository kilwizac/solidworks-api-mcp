---
type: method
interface: ISketchSegment
member: IGetConstraints
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [sketches]
---

# ISketchSegment.IGetConstraints

Gets the constraints for this sketch segment.

## Signature

```csharp
System.String IGetConstraints()
```

## Return Value

- in-process, unmanaged C++: Pointer to an array of sketch segment constraints (see Remarks)

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

The available constraint values are as follows:

- sgHORIZONTAL
- sgHORIZPOINTS
- sgVERTICAL
- sgVERTPOINTS
- sgCOLINEAR
- sgCORADIAL
- sgPERPENDICULAR
- sgPARALLEL
- sgTANGENT
- sgCONCENTRIC
- sgCOINCIDENT

- sgSYMMETRIC
- sgATMIDDLE
- sgATINTERSECT
- sgATPIERCE
- sgFIXED

- sgANGLE
- sgARCANG180
- sgARCANG270
- sgARCANG90
- sgARCANGBOTTOM
- sgARCANGLEFT

- sgARCANGRIGHT
- sgARCANGTOP
- sgDIAMETER
- sgDISTANCE
- sgSAMELENGTH
- sgOFFSETEDGE
- sgSNAPANGLE
- sgSNAPGRID
- sgSNAPLENGTH
- sgUSEEDGE
- sgMERGEPOINTS

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Get Sketch Segment Constraints (C++)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Sketch_Segment_Constraints_Example_CPlusPlus_COM.htm)

## See Also

- `ISketchSegment.GetConstraints`
- `ISketchSegment.IGetConstraintsCount`
- `IModelDoc2.SketchConstraintsDelAll`
