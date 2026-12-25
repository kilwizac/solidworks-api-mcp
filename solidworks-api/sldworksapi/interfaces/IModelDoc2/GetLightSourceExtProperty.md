---
type: method
interface: IModelDoc2
member: GetLightSourceExtProperty
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# IModelDoc2.GetLightSourceExtProperty

Gets a float, string, or integer value stored for the light source.

## Signature

```csharp
System.Object GetLightSourceExtProperty(System.Int32 ID, System.Int32 PropertyId)
```

## Parameters

- `ID` (System.Int32): ID of the light source
- `PropertyId` (System.Int32): ID of the property extension (see Remarks)

## Return Value

Value stored for the light source

## Remarks

The type returned is based on the how the data was placed. See IModelDoc2::AddLightSourceExtProperty for details.

Values for Id can range from 0 to n, where n = (the total number of light sources - 1). To get the total number of light sources, use IModelDoc2::GetLightSourceCount.

The PropertyId parameter takes a 0-based index of the property. Values returned from IModelDoc2::AddLightSourceExtProperty must be decremented by 1 when used as input to IModelDoc2::GetLightSourceExtProperty. However, do not decrement the error value of -1.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IModelDoc2.AddLightSource`
- `IModelDoc2.AddLightSourceExtProperty`
- `IModelDoc2.DeleteLightSource`
- `IModelDoc2.GetLightSourceCount`
- `IModelDoc2.GetLightSourceIdFromName`
- `IModelDoc2.GetLightSourceName`
- `IModelDoc2.SetLightSourceName`
- `IModelDoc2.SetLightSourcePropertyValuesVB`
- `IModelDoc2.ILightSourcePropertyValues`
- `IModelDoc2.LightSourcePropertyValues`
- `IModelDoc2.LightSourceUserName`
