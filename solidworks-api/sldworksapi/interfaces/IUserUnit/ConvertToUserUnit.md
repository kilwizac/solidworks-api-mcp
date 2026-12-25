---
type: method
interface: IUserUnit
member: ConvertToUserUnit
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2001 SP0
categories: [documents, ui]
---

# IUserUnit.ConvertToUserUnit

Converts the input value to document units.

## Signature

```csharp
System.String ConvertToUserUnit(System.Double ValueIn, System.Boolean ShowUsernames, System.Boolean NameInEnglish)
```

## Parameters

- `ValueIn` (System.Double): Value to convert
- `ShowUsernames` (System.Boolean): True to show the user names, false to not
- `NameInEnglish` (System.Boolean): True to return the name in English, false to not

## Return Value

Conversion to a string

## Availability

SOLIDWORKS 2001 FCS, Revision Number 9.0

## Examples

See the IUserUnit examples.

## See Also

- `IUserUnit.ConvertDoubleToSystemValue`
- `IUserUnit.ConvertToSystemValue`
