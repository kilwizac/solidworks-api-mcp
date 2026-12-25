---
type: method
interface: IAnnotation
member: SetName
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 1999
categories: [dimensions]
---

# IAnnotation.SetName

Sets the name of this annotation.

## Signature

```csharp
System.Boolean SetName(System.String NameIn)
```

## Parameters

- `NameIn` (System.String): New and unique name for this annotation

## Return Value

True if the name was successfully changed, false if the name was not successfully changed

## Remarks

This method verifies that the name is unique before attempting to set the name.

## Availability

SOLIDWORKS 99, datecode 1999207

## Examples

- [Get and Set Name of Note (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Names_of_Note_Example_VB.htm)

## See Also

- `IAnnotation.GetName`
