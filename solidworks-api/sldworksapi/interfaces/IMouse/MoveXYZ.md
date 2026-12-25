---
type: method
interface: IMouse
member: MoveXYZ
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [ui]
---

# IMouse.MoveXYZ

Moves the mouse pointer in the model space.

## Signature

```csharp
System.Boolean MoveXYZ(System.Double X, System.Double Y, System.Double Z, System.Int32 Flags)
```

## Parameters

- `X` (System.Double): x coordinate where to move the pointer
- `Y` (System.Double): y coordinate where to move the pointer
- `Z` (System.Double): z coordinate where to move the pointer
- `Flags` (System.Int32): Mouse command as defined in swMouse_e (see Remarks)

## Return Value

True if the pointer moved to the specified position, false if not

## Remarks

To use this method and access SOLIDWORKS commands, you must add a reference to SOLIDWORKS version Commands type library (substitute the actual SOLIDWORKS version number for version) or SolidWorks.Interop.swcommands.dll, typically installed in install_dir\api\redist.

The coordinate system is the model's coordinate system.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## Examples

- [Run SOLIDWORKS Commands and Synthesize Mouse Events (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Run_SolidWorks_Commands_and_Synthesize_Mouse_Events_Example_CSharp.htm)
- [Run SOLIDWORKS Commands and Synthesize Mouse Events (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Run_SolidWorks_Commands_and_Synthesize_Mouse_Events_Example_VBNET.htm)
- [Run SOLIDWORKS Commands and Synthesize Mouse Events (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Run_SOLIDWORKS_Commands_and_Synthesize_Mouse_Events_Example_VB.htm)
