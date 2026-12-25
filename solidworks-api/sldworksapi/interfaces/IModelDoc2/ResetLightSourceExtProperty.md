---
type: method
interface: IModelDoc2
member: ResetLightSourceExtProperty
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# IModelDoc2.ResetLightSourceExtProperty

Resets the properties for a light source.

## Signature

```csharp
void ResetLightSourceExtProperty(System.Int32 ID)
```

## Parameters

- `ID` (System.Int32): ID of the light source

## Remarks

Values for Id can range from 0 to n, where n = (the total number of light sources - 1). To get the total number of light sources, see IModelDoc2::GetLightSourceCount.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IModelDoc2.GetLightSourceExtProperty`
- `IModelDoc2.GetLightSourceIdFromName`
- `IModelDoc2.GetLightSourceName`
- `IModelDoc2.AddLightSource`
- `IModelDoc2.AddLightSourceExtProperty`
- `IModelDoc2.DeleteLightSource`
- `IModelDoc2.SetLightSourceName`
- `IModelDoc2.SetLightSourcePropertyValuesVB`
- `IModelDoc2.LightSourcePropertyValues`
- `IModelDoc2.LightSourceUserName`
- `IModelDoc2.ILightSourcePropertyValues`
