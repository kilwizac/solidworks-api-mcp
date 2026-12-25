---
type: method
interface: IAnnotation
member: GetPMIData
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [dimensions]
---

# IAnnotation.GetPMIData

Gets the Product and Manufacturing Information (PMI) feature data object for this STEP 242 annotation.

## Signature

```csharp
System.Object GetPMIData()
```

## Return Value

IPMIDatumData, IPMIDimensionData, IPMIGtolData; null or Nothing if the model is a drawing or no PMI data is associated with this annotation (see Remarks)

## Remarks

This method is not valid for drawings.

Use IAnnotation::GetPMIType to determine the feature data object returned by this method.

## Availability

SOLIDWORKS 2019 FCS, Revision Number 27.0

## Examples

- [Get PMI Data (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_PMI_Data_Example_VB.htm)
- [Get PMI Data (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_PMI_Data_Example_CSharp.htm)
