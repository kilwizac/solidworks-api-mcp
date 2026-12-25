---
type: method
interface: IDetailCircle
member: SetName
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2004 SP1
categories: [drawings]
---

# IDetailCircle.SetName

Sets the name of this detail circle, as displayed in the FeatureManager design tree.

## Signature

```csharp
System.Boolean SetName(System.String Name)
```

## Parameters

- `Name` (System.String): Name of this detail circle

## Return Value

True if setting the detail circle name is successful, false if not

## Remarks

If setting the name of a feature, then the new name must be unique in the FeatureManager design tree. If the name is not unique, then the name is not changed. Also, the name cannot contain any of the SOLIDWORKS reserved special characters.

## Availability

SOLIDWORKS 2004 SP1, Revision Number 12.1

## See Also

- `IDetailCircle.GetName`
