---
type: method
interface: IModelDoc2
member: AddLightSource
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# IModelDoc2.AddLightSource

Adds a type of light source to a scene with the specified names.

## Signature

```csharp
System.Boolean AddLightSource(System.String IdName, System.Int32 LTyp, System.String UserName)
```

## Parameters

- `IdName` (System.String): New light source ID name
- `LTyp` (System.Int32):

  New light source type:
  - 1 = Ambient light
  - 2 = Spot light
  - 3 = Point light
  - 4 = Directional light
- `UserName` (System.String): New light source user name

## Return Value

True if the light source creation was successful, false if not; for example, creation of a light source fails if IdName is not unique within this model

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Add Spotlight and Get Light Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Spotlight_and_Get_Light_Feature_Example_CSharp.htm)
- [Add Spotlight and Get Light Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Spotlight_and_Get_Light_Feature_Example_VBNET.htm)
- [Add Spotlight and Get Light Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Spotlight_and_Get_Light_Feature_Example_VB.htm)

## See Also

- `IModelDoc2.AddLightSourceExtProperty`
- `IModelDoc2.DeleteLightSource`
- `IModelDoc2.GetLightSourceCount`
- `IModelDoc2.GetLightSourceExtProperty`
- `IModelDoc2.GetLightSourceIdFromName`
- `IModelDoc2.GetLightSourceName`
- `IModelDoc2.ResetLightSourceExtProperty`
- `IModelDoc2.SetLightSourceName`
- `IModelDoc2.SetLightSourcePropertyValuesVB`
- `IModelDoc2.ILightSourcePropertyValues`
- `IModelDoc2.LightSourcePropertyValues`
- `IModelDoc2.LightSourceUserName`
