---
type: property
interface: IManipulator
member: Options
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2009 SP2
categories: [documents]
readonly: false
---

# IManipulator.Options

Gets or sets whether the manipulator is deleted when a component in an assembly is modified or deleted.

## Signature

```csharp
System.Int32 Options {get; set;}
```

## Return Value

Option as defined in swManipulatorOptions_e (see Remarks)

## Remarks

SOLIDWORKS recommends setting this property to swManipulatorOpts_KeepAfterComponentModify when working in an assembly.

## Availability

SOLIDWORKS 2009 SP2, Revision Number 17.2
