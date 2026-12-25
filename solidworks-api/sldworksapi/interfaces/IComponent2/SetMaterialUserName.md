---
type: method
interface: IComponent2
member: SetMaterialUserName
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [assemblies, ui]
---

# IComponent2.SetMaterialUserName

Sets the material user name for this component.

## Signature

```csharp
System.Boolean SetMaterialUserName(System.String Name)
```

## Parameters

- `Name` (System.String): Material user name property

## Return Value

True if the material user name was set, false if not

## Remarks

This material name is visible to the user.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IComponent2.GetMaterialUserName`
