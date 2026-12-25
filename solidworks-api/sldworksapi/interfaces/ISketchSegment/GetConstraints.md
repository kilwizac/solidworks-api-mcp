---
type: method
interface: ISketchSegment
member: GetConstraints
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [sketches]
---

# ISketchSegment.GetConstraints

Gets the constraints for this sketch segment.

## Signature

```csharp
System.Object GetConstraints()
```

## Return Value

Array of sketch segment constraints (see Remarks)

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

- [Get Sketch Constraints (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Sketch_Constraints_Example_VB.htm)

## See Also

- `ISketchSegment.IGetConstraints`
- `ISketchSegment.IGetConstraintsCount`
- `IModelDoc2.SketchConstraintsDelAll`
