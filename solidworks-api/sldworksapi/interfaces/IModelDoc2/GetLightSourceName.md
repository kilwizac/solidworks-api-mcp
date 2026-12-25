---
type: method
interface: IModelDoc2
member: GetLightSourceName
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# IModelDoc2.GetLightSourceName

Gets the name of a light source used internally by the SOLIDWORKS Design application.

## Signature

```csharp
System.String GetLightSourceName(System.Int32 ID)
```

## Parameters

- `ID` (System.Int32): ID of light source

## Return Value

Name of the light source

## Remarks

Values for id can range from 0 to n, where n = (the total number of light sources - 1). To get the total number of light sources, use IModelDoc2::GetLightSourceCount.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Turn Lights On (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Turn_Lights_On_Example_VB.htm)

## See Also

- `IModelDoc2.AddLightSource`
- `IModelDoc2.AddLightSourceExtProperty`
- `IModelDoc2.DeleteLightSource`
- `IModelDoc2.GetLightSourceCount`
- `IModelDoc2.GetLightSourceExtProperty`
- `IModelDoc2.GetLightSourceIdFromName`
- `IModelDoc2.ResetLightSourceExtProperty`
- `IModelDoc2.SetLightSourceName`
- `IModelDoc2.SetLightSourcePropertyValuesVB`
- `IModelDoc2.ILightSourcePropertyValues`
- `IModelDoc2.LightSourcePropertyValues`
- `IModelDoc2.LightSourceUserName`
