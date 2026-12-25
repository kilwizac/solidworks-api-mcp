---
type: property
interface: IRefPlaneFeatureData
member: Selections
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features, selections]
readonly: false
---

# IRefPlaneFeatureData.Selections

Gets or sets the selected entities used to create the reference plane feature or sets the entities to use to create the reference plane feature.

## Signature

```csharp
System.Object Selections {get; set;}
```

## Return Value

Array of selected entities

## Remarks

See Accessing Selections that Define Features for additional details on using this method.

IMPORTANT: Reference planes created in SOLIDWORKS 2010 or later are constraint based; reference planes created in SOLIDWORKS 2009 or earlier are not. See the Remarks section in the IRefPlaneFeatureData interface topic for details about reference planes and this interface.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## See Also

- `IRefPlaneFeatureData.GetSelectionsCount`
- `IRefPlaneFeatureData.IGetSelections`
- `IRefPlaneFeatureData.ISetSelections`
